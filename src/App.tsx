import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import { toast } from 'sonner@2.0.3'
import { Header } from './components/Header'
import { ShoppingCart } from './components/ShoppingCart'
import { UserProfile } from './components/UserProfile'
import { HomePage } from './pages/HomePage'
import { ProductsPage } from './pages/ProductsPage'
import { GalleryPage } from './pages/GalleryPage'
import { CustomizerPage } from './pages/CustomizerPage'
import { supabase } from './utils/supabase/client'
import { productAPI, cartAPI, userAPI, orderAPI, authAPI } from './utils/api'
import type { Product, CartItem, User, Order } from './utils/api'

function AppContent() {
  // Real data state
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // State management
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isUserProfileOpen, setIsUserProfileOpen] = useState(false)
  const [customizingProduct, setCustomizingProduct] = useState<Product | null>(null)
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [accessToken, setAccessToken] = useState<string | null>(null)
  
  const navigate = useNavigate()

  // Initialize app data
  useEffect(() => {
    const initializeApp = async () => {
      try {
        setIsLoading(true)
        
        // Check for existing session
        const { data: { session } } = await supabase.auth.getSession()
        if (session?.access_token) {
          setAccessToken(session.access_token)
          const userProfile = await userAPI.getProfile(session.user.id, session.access_token)
          setCurrentUser(userProfile)
          
          // Load user's cart
          const cart = await cartAPI.get(session.user.id, session.access_token)
          setCartItems(cart)
          
          // Load user's orders
          const userOrders = await orderAPI.getUserOrders(session.user.id, session.access_token)
          setOrders(userOrders)
        }
        
        // Load products
        let productsData = await productAPI.getAll()
        
        // If no products, initialize them
        if (productsData.length === 0) {
          await productAPI.initializeProducts()
          productsData = await productAPI.getAll()
        }
        
        setProducts(productsData)
      } catch (error) {
        console.log('Error initializing app:', error)
        toast.error('Error cargando la aplicación')
      } finally {
        setIsLoading(false)
      }
    }

    initializeApp()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.access_token) {
        setAccessToken(session.access_token)
        try {
          const userProfile = await userAPI.getProfile(session.user.id, session.access_token)
          setCurrentUser(userProfile)
          
          const cart = await cartAPI.get(session.user.id, session.access_token)
          setCartItems(cart)
          
          const userOrders = await orderAPI.getUserOrders(session.user.id, session.access_token)
          setOrders(userOrders)
        } catch (error) {
          console.log('Error loading user data:', error)
        }
      } else if (event === 'SIGNED_OUT') {
        setAccessToken(null)
        setCurrentUser(null)
        setCartItems([])
        setOrders([])
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  // Cart management
  const addToCart = async (product: Product, customization?: any) => {
    try {
      if (!currentUser || !accessToken) {
        toast.error('Debes iniciar sesión para agregar productos al carrito')
        setIsUserProfileOpen(true)
        return
      }

      const response = await cartAPI.add(currentUser.id, accessToken, product, customization)
      setCartItems(response.cart)
      toast.success(`${product.name} agregado al carrito`)
    } catch (error) {
      console.log('Error adding to cart:', error)
      toast.error('Error agregando al carrito')
    }
  }

  const updateQuantity = async (itemId: string, quantity: number) => {
    try {
      if (!currentUser || !accessToken) return

      if (quantity === 0) {
        removeFromCart(itemId)
      } else {
        const response = await cartAPI.updateQuantity(currentUser.id, accessToken, itemId, quantity)
        setCartItems(response.cart)
      }
    } catch (error) {
      console.log('Error updating quantity:', error)
      toast.error('Error actualizando cantidad')
    }
  }

  const removeFromCart = async (itemId: string) => {
    try {
      if (!currentUser || !accessToken) return

      const response = await cartAPI.remove(currentUser.id, accessToken, itemId)
      setCartItems(response.cart)
      toast.success('Producto eliminado del carrito')
    } catch (error) {
      console.log('Error removing from cart:', error)
      toast.error('Error eliminando del carrito')
    }
  }

  // User management
  const handleLogin = async (email: string, password: string) => {
    try {
      const { data: { session }, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        console.log('Login error:', error)
        toast.error('Credenciales incorrectas')
        return
      }

      if (session?.access_token) {
        setAccessToken(session.access_token)
        const userProfile = await userAPI.getProfile(session.user.id, session.access_token)
        setCurrentUser(userProfile)
        
        // Load user's cart and orders
        const cart = await cartAPI.get(session.user.id, session.access_token)
        setCartItems(cart)
        
        const userOrders = await orderAPI.getUserOrders(session.user.id, session.access_token)
        setOrders(userOrders)
        
        setIsUserProfileOpen(false)
        toast.success('¡Bienvenido!')
      }
    } catch (error) {
      console.log('Login error:', error)
      toast.error('Error al iniciar sesión')
    }
  }

  const handleRegister = async (userData: any) => {
    try {
      const { email, password, name } = userData
      
      const response = await authAPI.signup(email, password, name)
      
      // Sign in the newly created user
      const { data: { session }, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        console.log('Auto-login error:', error)
        toast.success('Cuenta creada. Por favor inicia sesión.')
        return
      }

      if (session?.access_token) {
        setAccessToken(session.access_token)
        setCurrentUser(response.user)
        setIsUserProfileOpen(false)
        toast.success('Cuenta creada exitosamente')
      }
    } catch (error) {
      console.log('Registration error:', error)
      toast.error('Error al crear la cuenta')
    }
  }

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut()
      setAccessToken(null)
      setCurrentUser(null)
      setCartItems([])
      setOrders([])
      setIsUserProfileOpen(false)
      toast.success('Sesión cerrada')
    } catch (error) {
      console.log('Logout error:', error)
      toast.error('Error al cerrar sesión')
    }
  }

  const handleCheckout = async () => {
    try {
      if (cartItems.length === 0) {
        toast.error('El carrito está vacío')
        return
      }
      
      if (!currentUser || !accessToken) {
        toast.error('Debes iniciar sesión para continuar')
        setIsUserProfileOpen(true)
        return
      }

      const total = cartItems.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0)
      
      const order = await orderAPI.create(
        accessToken,
        cartItems,
        total,
        currentUser.address
      )

      // Refresh user profile to get updated stats
      const updatedProfile = await userAPI.getProfile(currentUser.id, accessToken)
      setCurrentUser(updatedProfile)

      // Refresh orders
      const userOrders = await orderAPI.getUserOrders(currentUser.id, accessToken)
      setOrders(userOrders)

      // Refresh products to update stock
      const updatedProducts = await productAPI.getAll()
      setProducts(updatedProducts)

      setCartItems([])
      setIsCartOpen(false)
      toast.success(`Pedido realizado por ${total.toFixed(2)}`)
    } catch (error) {
      console.log('Checkout error:', error)
      toast.error('Error procesando el pedido')
    }
  }

  const handleSelectGalleryImage = (imageUrl: string) => {
    toast.success('Imagen seleccionada. Ve a personalizar un producto para usarla.')
    navigate('/productos')
  }

  const handleCustomize = (product: Product) => {
    setCustomizingProduct(product)
    navigate('/personalizar')
  }

  const handleUpdateProfile = async (userData: Partial<User>) => {
    try {
      if (!currentUser || !accessToken) return

      const response = await userAPI.updateProfile(currentUser.id, accessToken, userData)
      setCurrentUser(response.user)
      toast.success('Perfil actualizado')
    } catch (error) {
      console.log('Error updating profile:', error)
      toast.error('Error actualizando perfil')
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Cargando e-commerce...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartItems={cartItems.length}
        onCartOpen={() => setIsCartOpen(true)}
        onUserOpen={() => setIsUserProfileOpen(true)}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route 
            path="/productos" 
            element={
              <ProductsPage
                products={products}
                onAddToCart={(product) => addToCart(product)}
                onCustomize={handleCustomize}
              />
            } 
          />
          <Route 
            path="/galeria" 
            element={<GalleryPage onSelectImage={handleSelectGalleryImage} />} 
          />
          <Route 
            path="/personalizar" 
            element={
              <CustomizerPage
                product={customizingProduct}
                onAddToCart={(product, customization) => addToCart(product, customization)}
              />
            } 
          />
        </Routes>
      </main>

      {/* Shopping Cart */}
      <ShoppingCart
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />

      {/* User Profile */}
      <UserProfile
        user={currentUser}
        orders={orders}
        isOpen={isUserProfileOpen}
        onClose={() => setIsUserProfileOpen(false)}
        onLogin={handleLogin}
        onRegister={handleRegister}
        onLogout={handleLogout}
        onUpdateProfile={handleUpdateProfile}
      />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}