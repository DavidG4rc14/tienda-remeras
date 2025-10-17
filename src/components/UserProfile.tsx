import { useState } from 'react'
import { User, Mail, Phone, MapPin, Package, Heart, Settings, LogOut } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Badge } from './ui/badge'
import { Separator } from './ui/separator'
import { ImageWithFallback } from './figma/ImageWithFallback'

interface User {
  id: string
  name: string
  email: string
  phone: string
  address: {
    street: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  avatar?: string
  joinDate: string
  totalOrders: number
  totalSpent: number
}

interface Order {
  id: string
  date: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  total: number
  items: {
    name: string
    quantity: number
    price: number
    image: string
  }[]
}

interface UserProfileProps {
  user: User | null
  orders: Order[]
  isOpen: boolean
  onClose: () => void
  onLogin: (email: string, password: string) => void
  onRegister: (userData: any) => void
  onLogout: () => void
  onUpdateProfile: (userData: Partial<User>) => void
}

export function UserProfile({ 
  user, 
  orders, 
  isOpen, 
  onClose, 
  onLogin, 
  onRegister, 
  onLogout,
  onUpdateProfile 
}: UserProfileProps) {
  const [isLoginMode, setIsLoginMode] = useState(true)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: '',
    confirmPassword: ''
  })
  const [profileData, setProfileData] = useState(user || {
    name: '',
    email: '',
    phone: '',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    }
  })

  const mockOrders: Order[] = [
    {
      id: 'ORD-001',
      date: '2024-03-15',
      status: 'delivered',
      total: 45.99,
      items: [
        {
          name: 'Camiseta Personalizada - Texto "Mi Diseño"',
          quantity: 1,
          price: 45.99,
          image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFpbiUyMHdoaXRlJTIwdC1zaGlydCUyMG1vY2t1cHxlbnwxfHx8fDE3NTg4OTE0MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        }
      ]
    },
    {
      id: 'ORD-002',
      date: '2024-03-10',
      status: 'processing',
      total: 89.98,
      items: [
        {
          name: 'Camiseta Negra - Diseño Personalizado',
          quantity: 2,
          price: 44.99,
          image: 'https://images.unsplash.com/photo-1610502778270-c5c6f4c7d575?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHQtc2hpcnQlMjBtb2NrdXB8ZW58MXx8fHwxNzU4ODkxNDMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        }
      ]
    }
  ]

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'delivered': return 'bg-green-500'
      case 'shipped': return 'bg-blue-500'
      case 'processing': return 'bg-yellow-500'
      case 'pending': return 'bg-orange-500'
      case 'cancelled': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'delivered': return 'Entregado'
      case 'shipped': return 'Enviado'
      case 'processing': return 'Procesando'
      case 'pending': return 'Pendiente'
      case 'cancelled': return 'Cancelado'
      default: return status
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isLoginMode) {
      onLogin(formData.email, formData.password)
    } else {
      if (formData.password !== formData.confirmPassword) {
        alert('Las contraseñas no coinciden')
        return
      }
      onRegister({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password
      })
    }
  }

  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault()
    onUpdateProfile(profileData as Partial<User>)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
      <div className="bg-background w-full max-w-4xl h-[90vh] overflow-hidden rounded-lg">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">
              {user ? 'Mi Cuenta' : 'Iniciar Sesión'}
            </h2>
            <Button variant="ghost" size="sm" onClick={onClose}>
              ×
            </Button>
          </div>
        </div>

        <div className="h-[calc(90vh-88px)] overflow-y-auto">
          {!user ? (
            // Login/Register Form
            <div className="p-6 max-w-md mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-center">
                    {isLoginMode ? 'Iniciar Sesión' : 'Crear Cuenta'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLoginMode && (
                      <>
                        <div className="space-y-2">
                          <Label htmlFor="name">Nombre completo</Label>
                          <Input
                            id="name"
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            required={!isLoginMode}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="phone">Teléfono</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          />
                        </div>
                      </>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Contraseña</Label>
                      <Input
                        id="password"
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                        required
                      />
                    </div>

                    {!isLoginMode && (
                      <div className="space-y-2">
                        <Label htmlFor="confirmPassword">Confirmar contraseña</Label>
                        <Input
                          id="confirmPassword"
                          type="password"
                          value={formData.confirmPassword}
                          onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                          required={!isLoginMode}
                        />
                      </div>
                    )}

                    <Button type="submit" className="w-full">
                      {isLoginMode ? 'Iniciar Sesión' : 'Crear Cuenta'}
                    </Button>

                    <div className="text-center">
                      <Button
                        type="button"
                        variant="link"
                        onClick={() => setIsLoginMode(!isLoginMode)}
                      >
                        {isLoginMode
                          ? '¿No tienes cuenta? Regístrate'
                          : '¿Ya tienes cuenta? Inicia sesión'}
                      </Button>
                    </div>

                    {/* Demo credentials */}
                    <div className="text-xs text-muted-foreground text-center p-3 bg-muted rounded">
                      <p>Credenciales de prueba:</p>
                      <p>Email: demo@ejemplo.com</p>
                      <p>Contraseña: demo123</p>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          ) : (
            // User Profile
            <div className="p-6">
              <Tabs defaultValue="profile" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="profile">Perfil</TabsTrigger>
                  <TabsTrigger value="orders">Pedidos</TabsTrigger>
                  <TabsTrigger value="favorites">Favoritos</TabsTrigger>
                  <TabsTrigger value="settings">Configuración</TabsTrigger>
                </TabsList>

                <TabsContent value="profile" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                          <User className="h-8 w-8" />
                        </div>
                        <div>
                          <h3>{user.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            Miembro desde {new Date(user.joinDate).toLocaleDateString()}
                          </p>
                        </div>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid md:grid-cols-3 gap-4 mb-6">
                        <div className="text-center">
                          <div className="text-2xl font-bold">{user.totalOrders}</div>
                          <div className="text-sm text-muted-foreground">Pedidos totales</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold">${user.totalSpent}</div>
                          <div className="text-sm text-muted-foreground">Total gastado</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold">Gold</div>
                          <div className="text-sm text-muted-foreground">Estado VIP</div>
                        </div>
                      </div>

                      <form onSubmit={handleProfileUpdate} className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="profileName">Nombre</Label>
                            <Input
                              id="profileName"
                              value={profileData.name}
                              onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="profileEmail">Email</Label>
                            <Input
                              id="profileEmail"
                              type="email"
                              value={profileData.email}
                              onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="profilePhone">Teléfono</Label>
                          <Input
                            id="profilePhone"
                            value={profileData.phone}
                            onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                          />
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-medium">Dirección</h4>
                          <div className="space-y-2">
                            <Input
                              placeholder="Calle y número"
                              value={profileData.address?.street || ''}
                              onChange={(e) => setProfileData({
                                ...profileData,
                                address: {...profileData.address, street: e.target.value}
                              })}
                            />
                          </div>
                          <div className="grid md:grid-cols-3 gap-2">
                            <Input
                              placeholder="Ciudad"
                              value={profileData.address?.city || ''}
                              onChange={(e) => setProfileData({
                                ...profileData,
                                address: {...profileData.address, city: e.target.value}
                              })}
                            />
                            <Input
                              placeholder="Estado/Provincia"
                              value={profileData.address?.state || ''}
                              onChange={(e) => setProfileData({
                                ...profileData,
                                address: {...profileData.address, state: e.target.value}
                              })}
                            />
                            <Input
                              placeholder="Código postal"
                              value={profileData.address?.zipCode || ''}
                              onChange={(e) => setProfileData({
                                ...profileData,
                                address: {...profileData.address, zipCode: e.target.value}
                              })}
                            />
                          </div>
                        </div>

                        <Button type="submit">
                          Actualizar Perfil
                        </Button>
                      </form>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="orders" className="space-y-4">
                  {mockOrders.length === 0 ? (
                    <Card>
                      <CardContent className="text-center py-12">
                        <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                        <h3 className="text-lg font-medium mb-2">No tienes pedidos aún</h3>
                        <p className="text-muted-foreground">
                          ¡Explora nuestros productos y haz tu primer pedido!
                        </p>
                      </CardContent>
                    </Card>
                  ) : (
                    mockOrders.map((order) => (
                      <Card key={order.id}>
                        <CardHeader>
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium">Pedido #{order.id}</h4>
                              <p className="text-sm text-muted-foreground">
                                {new Date(order.date).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="text-right">
                              <Badge className={`${getStatusColor(order.status)} text-white`}>
                                {getStatusText(order.status)}
                              </Badge>
                              <p className="text-sm font-medium mt-1">${order.total}</p>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            {order.items.map((item, index) => (
                              <div key={index} className="flex items-center gap-3">
                                <ImageWithFallback
                                  src={item.image}
                                  alt={item.name}
                                  className="w-12 h-12 object-cover rounded"
                                />
                                <div className="flex-1">
                                  <p className="text-sm font-medium">{item.name}</p>
                                  <p className="text-xs text-muted-foreground">
                                    Cantidad: {item.quantity} × ${item.price}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </TabsContent>

                <TabsContent value="favorites">
                  <Card>
                    <CardContent className="text-center py-12">
                      <Heart className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-lg font-medium mb-2">No tienes favoritos aún</h3>
                      <p className="text-muted-foreground">
                        Marca productos como favoritos para verlos aquí
                      </p>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="settings">
                  <Card>
                    <CardHeader>
                      <CardTitle>Configuración de la cuenta</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between py-2">
                        <div>
                          <h4 className="font-medium">Notificaciones por email</h4>
                          <p className="text-sm text-muted-foreground">
                            Recibe actualizaciones sobre tus pedidos
                          </p>
                        </div>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </div>
                      
                      <Separator />
                      
                      <div className="flex items-center justify-between py-2">
                        <div>
                          <h4 className="font-medium">Ofertas promocionales</h4>
                          <p className="text-sm text-muted-foreground">
                            Recibe ofertas especiales y descuentos
                          </p>
                        </div>
                        <input type="checkbox" defaultChecked className="rounded" />
                      </div>
                      
                      <Separator />
                      
                      <Button variant="destructive" onClick={onLogout}>
                        <LogOut className="h-4 w-4 mr-2" />
                        Cerrar Sesión
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}