import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import { createClient } from "npm:@supabase/supabase-js@2.47.10";
import * as kv from "./kv_store.tsx";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Initialize Supabase client for server operations
const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
);

// Create storage bucket on startup
app.use('*', async (c, next) => {
  const bucketName = 'make-fe8f026d-custom-designs';
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
    if (!bucketExists) {
      await supabase.storage.createBucket(bucketName, { public: false });
      console.log('Created custom designs storage bucket');
    }
  } catch (error) {
    console.log('Storage bucket setup:', error);
  }
  await next();
});

// Health check endpoint
app.get("/make-server-fe8f026d/health", (c) => {
  return c.json({ status: "ok" });
});

// Initialize products data
app.post("/make-server-fe8f026d/init-products", async (c) => {
  try {
    const mockProducts = [
      {
        id: '1',
        name: 'Camiseta Básica Blanca',
        price: 25,
        originalPrice: 30,
        image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFpbiUyMHdoaXRlJTIwdC1zaGlydCUyMG1vY2t1cHxlbnwxfHx8fDE3NTg4OTE0MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.5,
        reviews: 128,
        colors: ['#FFFFFF', '#000000', '#FF0000', '#0000FF', '#00FF00'],
        sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
        category: 'Básicas',
        stock: 25,
        isCustomizable: true
      },
      {
        id: '2',
        name: 'Camiseta Premium Negra',
        price: 35,
        originalPrice: 45,
        image: 'https://images.unsplash.com/photo-1610502778270-c5c6f4c7d575?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHQtc2hpcnQlMjBtb2NrdXB8ZW58MXx8fHwxNzU4ODkxNDMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.8,
        reviews: 89,
        colors: ['#000000', '#FFFFFF', '#FF0000', '#0000FF'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        category: 'Premium',
        stock: 15,
        isCustomizable: true
      },
      {
        id: '3',
        name: 'Camiseta Diseño Personalizado',
        price: 45,
        image: 'https://images.unsplash.com/photo-1724490056260-44bf1de2617e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b20lMjBkZXNpZ24lMjB0LXNoaXJ0fGVufDF8fHx8MTc1ODg5MTQzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.9,
        reviews: 156,
        colors: ['#000000', '#FFFFFF', '#FF0000', '#0000FF', '#FFA500', '#800080'],
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        category: 'Diseñador',
        stock: 8,
        isCustomizable: true
      },
      {
        id: '4',
        name: 'Camiseta Eco-Friendly',
        price: 38,
        originalPrice: 42,
        image: 'https://images.unsplash.com/photo-1517467244020-159e3227bf9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduJTIwcHJpbnRzfGVufDF8fHx8MTc1ODg5MTQzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.6,
        reviews: 73,
        colors: ['#FFFFFF', '#90EE90', '#87CEEB', '#F0E68C'],
        sizes: ['S', 'M', 'L', 'XL'],
        category: 'Eco',
        stock: 20,
        isCustomizable: true
      },
      {
        id: '5',
        name: 'Camiseta Deportiva',
        price: 42,
        image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwbGFpbiUyMHdoaXRlJTIwdC1zaGlydCUyMG1vY2t1cHxlbnwxfHx8fDE3NTg4OTE0MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.7,
        reviews: 112,
        colors: ['#000000', '#FFFFFF', '#FF0000', '#0000FF', '#FFA500'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        category: 'Deportiva',
        stock: 0,
        isCustomizable: false
      },
      {
        id: '6',
        name: 'Camiseta Vintage',
        price: 33,
        originalPrice: 38,
        image: 'https://images.unsplash.com/photo-1610502778270-c5c6f4c7d575?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHQtc2hpcnQlMjBtb2NrdXB8ZW58MXx8fHwxNzU4ODkxNDMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        rating: 4.4,
        reviews: 67,
        colors: ['#8B4513', '#2F4F4F', '#800000', '#000000'],
        sizes: ['M', 'L', 'XL'],
        category: 'Vintage',
        stock: 12,
        isCustomizable: true
      }
    ];

    for (const product of mockProducts) {
      await kv.set(`product:${product.id}`, product);
    }

    return c.json({ success: true, message: "Products initialized", count: mockProducts.length });
  } catch (error) {
    console.log('Error initializing products:', error);
    return c.json({ error: "Failed to initialize products", details: error.message }, 500);
  }
});

// Products endpoints
app.get("/make-server-fe8f026d/products", async (c) => {
  try {
    const products = await kv.getByPrefix('product:');
    return c.json(products);
  } catch (error) {
    console.log('Error fetching products:', error);
    return c.json({ error: "Failed to fetch products", details: error.message }, 500);
  }
});

app.get("/make-server-fe8f026d/products/:id", async (c) => {
  try {
    const id = c.req.param('id');
    const product = await kv.get(`product:${id}`);
    
    if (!product) {
      return c.json({ error: "Product not found" }, 404);
    }
    
    return c.json(product);
  } catch (error) {
    console.log('Error fetching product:', error);
    return c.json({ error: "Failed to fetch product", details: error.message }, 500);
  }
});

app.put("/make-server-fe8f026d/products/:id/stock", async (c) => {
  try {
    const id = c.req.param('id');
    const { quantity } = await c.req.json();
    
    const product = await kv.get(`product:${id}`);
    if (!product) {
      return c.json({ error: "Product not found" }, 404);
    }
    
    product.stock = Math.max(0, product.stock - quantity);
    await kv.set(`product:${id}`, product);
    
    return c.json({ success: true, newStock: product.stock });
  } catch (error) {
    console.log('Error updating stock:', error);
    return c.json({ error: "Failed to update stock", details: error.message }, 500);
  }
});

// User signup route
app.post("/make-server-fe8f026d/signup", async (c) => {
  try {
    const { email, password, name } = await c.req.json();
    
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    });
    
    if (error) {
      console.log('Signup error:', error);
      return c.json({ error: "Signup failed", details: error.message }, 400);
    }
    
    // Create user profile in kv store
    const userProfile = {
      id: data.user.id,
      name,
      email,
      phone: '',
      address: {
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: ''
      },
      joinDate: new Date().toISOString(),
      totalOrders: 0,
      totalSpent: 0
    };
    
    await kv.set(`user:${data.user.id}`, userProfile);
    
    return c.json({ success: true, user: userProfile });
  } catch (error) {
    console.log('Signup error:', error);
    return c.json({ error: "Signup failed", details: error.message }, 500);
  }
});

// User profile endpoints
app.get("/make-server-fe8f026d/user/:id", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    
    const id = c.req.param('id');
    if (user.id !== id) {
      return c.json({ error: "Forbidden" }, 403);
    }
    
    const profile = await kv.get(`user:${id}`);
    if (!profile) {
      return c.json({ error: "User not found" }, 404);
    }
    
    return c.json(profile);
  } catch (error) {
    console.log('Error fetching user profile:', error);
    return c.json({ error: "Failed to fetch user profile", details: error.message }, 500);
  }
});

app.put("/make-server-fe8f026d/user/:id", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    
    const id = c.req.param('id');
    if (user.id !== id) {
      return c.json({ error: "Forbidden" }, 403);
    }
    
    const updates = await c.req.json();
    const profile = await kv.get(`user:${id}`);
    
    if (!profile) {
      return c.json({ error: "User not found" }, 404);
    }
    
    const updatedProfile = { ...profile, ...updates };
    await kv.set(`user:${id}`, updatedProfile);
    
    return c.json({ success: true, user: updatedProfile });
  } catch (error) {
    console.log('Error updating user profile:', error);
    return c.json({ error: "Failed to update user profile", details: error.message }, 500);
  }
});

// Cart endpoints
app.get("/make-server-fe8f026d/cart/:userId", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    
    const userId = c.req.param('userId');
    if (user.id !== userId) {
      return c.json({ error: "Forbidden" }, 403);
    }
    
    const cart = await kv.get(`cart:${userId}`) || [];
    return c.json(cart);
  } catch (error) {
    console.log('Error fetching cart:', error);
    return c.json({ error: "Failed to fetch cart", details: error.message }, 500);
  }
});

app.post("/make-server-fe8f026d/cart/:userId", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    
    const userId = c.req.param('userId');
    if (user.id !== userId) {
      return c.json({ error: "Forbidden" }, 403);
    }
    
    const { product, customization, quantity = 1 } = await c.req.json();
    
    const cart = await kv.get(`cart:${userId}`) || [];
    const printPrice = customization?.printType === 'vinyl' ? 5 :
                      customization?.printType === 'screen' ? 8 :
                      customization?.printType === 'digital' ? 12 :
                      customization?.printType === 'embroidery' ? 15 : 0;
    
    const unitPrice = product.price + printPrice;
    
    const newItem = {
      id: `${product.id}-${Date.now()}`,
      product,
      customization,
      quantity,
      unitPrice
    };
    
    cart.push(newItem);
    await kv.set(`cart:${userId}`, cart);
    
    return c.json({ success: true, cart });
  } catch (error) {
    console.log('Error adding to cart:', error);
    return c.json({ error: "Failed to add to cart", details: error.message }, 500);
  }
});

app.put("/make-server-fe8f026d/cart/:userId/:itemId", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    
    const userId = c.req.param('userId');
    if (user.id !== userId) {
      return c.json({ error: "Forbidden" }, 403);
    }
    
    const itemId = c.req.param('itemId');
    const { quantity } = await c.req.json();
    
    const cart = await kv.get(`cart:${userId}`) || [];
    const updatedCart = cart.map(item => 
      item.id === itemId ? { ...item, quantity } : item
    );
    
    await kv.set(`cart:${userId}`, updatedCart);
    
    return c.json({ success: true, cart: updatedCart });
  } catch (error) {
    console.log('Error updating cart item:', error);
    return c.json({ error: "Failed to update cart item", details: error.message }, 500);
  }
});

app.delete("/make-server-fe8f026d/cart/:userId/:itemId", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    
    const userId = c.req.param('userId');
    if (user.id !== userId) {
      return c.json({ error: "Forbidden" }, 403);
    }
    
    const itemId = c.req.param('itemId');
    
    const cart = await kv.get(`cart:${userId}`) || [];
    const updatedCart = cart.filter(item => item.id !== itemId);
    
    await kv.set(`cart:${userId}`, updatedCart);
    
    return c.json({ success: true, cart: updatedCart });
  } catch (error) {
    console.log('Error removing cart item:', error);
    return c.json({ error: "Failed to remove cart item", details: error.message }, 500);
  }
});

app.delete("/make-server-fe8f026d/cart/:userId", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    
    const userId = c.req.param('userId');
    if (user.id !== userId) {
      return c.json({ error: "Forbidden" }, 403);
    }
    
    await kv.set(`cart:${userId}`, []);
    
    return c.json({ success: true, cart: [] });
  } catch (error) {
    console.log('Error clearing cart:', error);
    return c.json({ error: "Failed to clear cart", details: error.message }, 500);
  }
});

// Orders endpoints
app.post("/make-server-fe8f026d/orders", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    
    const { items, total, shippingAddress } = await c.req.json();
    
    const order = {
      id: `order-${Date.now()}`,
      userId: user.id,
      items,
      total,
      shippingAddress,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    await kv.set(`order:${order.id}`, order);
    
    // Update user profile
    const userProfile = await kv.get(`user:${user.id}`);
    if (userProfile) {
      userProfile.totalOrders += 1;
      userProfile.totalSpent += total;
      await kv.set(`user:${user.id}`, userProfile);
    }
    
    // Update product stock
    for (const item of items) {
      const product = await kv.get(`product:${item.product.id}`);
      if (product && product.stock > 0) {
        product.stock = Math.max(0, product.stock - item.quantity);
        await kv.set(`product:${item.product.id}`, product);
      }
    }
    
    // Clear cart
    await kv.set(`cart:${user.id}`, []);
    
    return c.json({ success: true, order });
  } catch (error) {
    console.log('Error creating order:', error);
    return c.json({ error: "Failed to create order", details: error.message }, 500);
  }
});

app.get("/make-server-fe8f026d/orders/:userId", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    
    const userId = c.req.param('userId');
    if (user.id !== userId) {
      return c.json({ error: "Forbidden" }, 403);
    }
    
    const orders = await kv.getByPrefix('order:');
    const userOrders = orders.filter(order => order.userId === userId);
    
    return c.json(userOrders);
  } catch (error) {
    console.log('Error fetching orders:', error);
    return c.json({ error: "Failed to fetch orders", details: error.message }, 500);
  }
});

// Custom design upload endpoint
app.post("/make-server-fe8f026d/upload-design", async (c) => {
  try {
    const accessToken = c.req.header('Authorization')?.split(' ')[1];
    const { data: { user }, error } = await supabase.auth.getUser(accessToken);
    
    if (!user?.id) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    
    const body = await c.req.parseBody();
    const file = body['file'] as File;
    
    if (!file) {
      return c.json({ error: "No file provided" }, 400);
    }
    
    const fileName = `${user.id}/${Date.now()}-${file.name}`;
    const bucketName = 'make-fe8f026d-custom-designs';
    
    const { data, error: uploadError } = await supabase.storage
      .from(bucketName)
      .upload(fileName, file);
    
    if (uploadError) {
      console.log('Upload error:', uploadError);
      return c.json({ error: "Failed to upload file", details: uploadError.message }, 500);
    }
    
    const { data: signedUrlData } = await supabase.storage
      .from(bucketName)
      .createSignedUrl(fileName, 3600 * 24 * 365); // 1 year expiry
    
    return c.json({ 
      success: true, 
      fileName,
      url: signedUrlData?.signedUrl 
    });
  } catch (error) {
    console.log('Error uploading design:', error);
    return c.json({ error: "Failed to upload design", details: error.message }, 500);
  }
});

// Gallery images endpoint
app.get("/make-server-fe8f026d/gallery", async (c) => {
  try {
    const galleryImages = [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb29sJTIwZGVzaWduJTIwdC1zaGlydHxlbnwxfHx8fDE3NTg4OTE0MzN8MA&ixlib=rb-4.1.0&q=80&w=400&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxncmFwaGljJTIwZGVzaWduJTIwdC1zaGlydHxlbnwxfHx8fDE3NTg4OTE0MzN8MA&ixlib=rb-4.1.0&q=80&w=400&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1512327428771-2d8b5a1f3e4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxncmFwaGljJTIwZGVzaWduJTIwdC1zaGlydHxlbnwxfHx8fDE3NTg4OTE0MzN8MA&ixlib=rb-4.1.0&q=80&w=400&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxncmFwaGljJTIwZGVzaWduJTIwdC1zaGlydHxlbnwxfHx8fDE3NTg4OTE0MzN8MA&ixlib=rb-4.1.0&q=80&w=400&utm_source=figma&utm_medium=referral',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxncmFwaGljJTIwZGVzaWduJTIwdC1zaGlydHxlbnwxfHx8fDE3NTg4OTE0MzN8MA&ixlib=rb-4.1.0&q=80&w=400&utm_source=figma&utm_medium=referral'
    ];
    
    return c.json(galleryImages);
  } catch (error) {
    console.log('Error fetching gallery:', error);
    return c.json({ error: "Failed to fetch gallery", details: error.message }, 500);
  }
});

Deno.serve(app.fetch);